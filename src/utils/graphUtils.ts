import type { GraphData, HeroNode, RelationshipEdge, ForceGraphData, FilterState, ForceGraphNode, ForceGraphLink } from '../types';

/**
 * 根据筛选条件过滤图数据
 */
export function filterGraphData(
  graphData: GraphData,
  filter: FilterState
): ForceGraphData {
  let filteredNodes = [...graphData.nodes];

  // 按星组筛选
  if (filter.starGroup !== 'all') {
    filteredNodes = filteredNodes.filter(node => node.star_group === filter.starGroup);
  }

  // 按排名范围筛选
  filteredNodes = filteredNodes.filter(
    node => node.rank >= filter.rankRange[0] && node.rank <= filter.rankRange[1]
  );

  // 按阵营筛选
  if (filter.factions.length > 0) {
    filteredNodes = filteredNodes.filter(node =>
      filter.factions.some(faction => node.pre_liangshan_faction.includes(faction))
    );
  }

  // 按搜索文本筛选
  if (filter.searchText.trim()) {
    const searchLower = filter.searchText.toLowerCase();
    filteredNodes = filteredNodes.filter(node =>
      node.name.toLowerCase().includes(searchLower) ||
      node.nickname.toLowerCase().includes(searchLower) ||
      node.star.toLowerCase().includes(searchLower) ||
      node.aliases.some(alias => alias.toLowerCase().includes(searchLower)) ||
      node.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  const nodeIds = new Set(filteredNodes.map(n => n.id));

  // 过滤边：只保留两端节点都存在的边
  let filteredEdges = graphData.edges.filter(
    edge => nodeIds.has(edge.source) && nodeIds.has(edge.target)
  );

  // 按关系类型筛选
  if (filter.relationTypes.length > 0) {
    filteredEdges = filteredEdges.filter(edge =>
      filter.relationTypes.includes(edge.type)
    );
  }

  return {
    nodes: filteredNodes as ForceGraphNode[],
    links: filteredEdges as ForceGraphLink[]
  };
}

/**
 * 获取节点颜色
 */
export function getNodeColor(node: HeroNode, highlightedNodes?: Set<string>): string {
  // 如果有高亮节点集合，非高亮节点显示为灰色
  if (highlightedNodes && highlightedNodes.size > 0 && !highlightedNodes.has(node.id)) {
    return '#4a4a4a';
  }

  // 天罡星用暖色，地煞星用冷色
  if (node.star_group === '天罡星') {
    // 核心人物特殊颜色
    if (node.rank <= 5) return '#d4af37'; // 金色
    return '#c9502d'; // 暗红
  } else {
    return '#4a90c9'; // 蓝色
  }
}

/**
 * 获取节点大小
 */
export function getNodeSize(node: HeroNode): number {
  // 核心人物更大
  if (node.rank <= 5) return 12;
  if (node.rank <= 36) return 8; // 天罡星
  return 6; // 地煞星
}

/**
 * 获取边颜色
 */
export function getLinkColor(edge: RelationshipEdge, highlightedLinks?: Set<string>): string {
  const linkId = `${edge.source}-${edge.target}`;

  if (highlightedLinks && highlightedLinks.size > 0 && !highlightedLinks.has(linkId)) {
    return 'rgba(100, 100, 100, 0.15)';
  }

  // 根据关系类型设置不同颜色
  const typeColorMap: Record<string, string> = {
    'sworn_brothers': 'rgba(212, 175, 55, 0.6)', // 金色 - 结义
    'kinship': 'rgba(201, 80, 45, 0.6)', // 红色 - 亲属
    'spouse': 'rgba(201, 80, 45, 0.8)', // 深红 - 夫妻
    'trusted_friend': 'rgba(74, 144, 201, 0.6)', // 蓝色 - 好友
    'same_faction': 'rgba(150, 150, 150, 0.4)', // 灰色 - 同阵营
  };

  return typeColorMap[edge.type] || 'rgba(150, 150, 150, 0.3)';
}

/**
 * 获取边宽度
 */
export function getLinkWidth(edge: RelationshipEdge): number {
  return edge.strength * 0.5 + 0.5;
}

/**
 * 获取所有唯一的阵营列表
 */
export function getAllFactions(nodes: HeroNode[]): string[] {
  const factionsSet = new Set<string>();
  nodes.forEach(node => {
    if (node.pre_liangshan_faction) {
      // 分割多个阵营（用 / 分隔）
      const factions = node.pre_liangshan_faction.split('/').map(f => f.trim());
      factions.forEach(f => factionsSet.add(f));
    }
  });
  return Array.from(factionsSet).sort();
}

/**
 * 获取所有关系类型
 */
export function getAllRelationTypes(edges: RelationshipEdge[]): string[] {
  const typesSet = new Set(edges.map(e => e.type));
  return Array.from(typesSet).sort();
}

/**
 * 查找节点之间的最短路径（BFS）
 */
export function findShortestPath(
  graphData: GraphData,
  startId: string,
  endId: string
): { path: HeroNode[]; edges: RelationshipEdge[] } | null {
  if (startId === endId) return null;

  const queue: { nodeId: string; path: string[]; edges: RelationshipEdge[] }[] = [
    { nodeId: startId, path: [startId], edges: [] }
  ];
  const visited = new Set<string>([startId]);

  // 建立邻接表
  const adjacency = new Map<string, { nodeId: string; edge: RelationshipEdge }[]>();
  graphData.edges.forEach(edge => {
    if (!adjacency.has(edge.source)) adjacency.set(edge.source, []);
    if (!adjacency.has(edge.target)) adjacency.set(edge.target, []);
    adjacency.get(edge.source)!.push({ nodeId: edge.target, edge });
    // 无向边也要反向添加
    if (!edge.directed) {
      adjacency.get(edge.target)!.push({ nodeId: edge.source, edge });
    }
  });

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current.nodeId === endId) {
      // 找到目标，构建结果
      const nodes = current.path.map(id => graphData.nodes.find(n => n.id === id)!);
      return { path: nodes, edges: current.edges };
    }

    const neighbors = adjacency.get(current.nodeId) || [];
    for (const { nodeId, edge } of neighbors) {
      if (!visited.has(nodeId)) {
        visited.add(nodeId);
        queue.push({
          nodeId,
          path: [...current.path, nodeId],
          edges: [...current.edges, edge]
        });
      }
    }
  }

  return null; // 未找到路径
}

/**
 * 获取节点的直接邻居
 */
export function getNeighbors(nodeId: string, edges: RelationshipEdge[]): Set<string> {
  const neighbors = new Set<string>();
  edges.forEach(edge => {
    if (edge.source === nodeId) neighbors.add(edge.target);
    if (edge.target === nodeId) neighbors.add(edge.source);
  });
  return neighbors;
}
