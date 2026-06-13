// 数据类型定义

export interface HeroNode {
  id: string;
  rank: number;
  name: string;
  nickname: string;
  aliases: string[];
  star: string;
  star_group: '天罡星' | '地煞星';
  original_identity: string;
  pre_liangshan_faction: string;
  liangshan_role: string;
  summary: string;
  tags: string[];
}

export interface RelationshipEdge {
  source: string;
  target: string;
  source_name: string;
  target_name: string;
  type: string;
  label: string;
  context: string;
  mediator?: string;
  event?: string;
  strength: number;
  directed: boolean;
}

export interface GraphData {
  metadata: {
    title: string;
    version: string;
    purpose: string;
    basis: string;
    notes: string[];
  };
  relation_types: Record<string, string>;
  nodes: HeroNode[];
  edges: RelationshipEdge[];
}

// Force Graph 需要的节点类型
export interface ForceGraphNode extends HeroNode {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

// Force Graph 需要的边类型
export interface ForceGraphLink extends RelationshipEdge {
  source: string | ForceGraphNode;
  target: string | ForceGraphNode;
}

export interface ForceGraphData {
  nodes: ForceGraphNode[];
  links: ForceGraphLink[];
}

// 筛选器状态
export interface FilterState {
  starGroup: 'all' | '天罡星' | '地煞星';
  relationTypes: string[];
  rankRange: [number, number];
  factions: string[];
  searchText: string;
}
