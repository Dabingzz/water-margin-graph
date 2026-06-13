import { useEffect, useState, useRef, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { GraphData, FilterState, ForceGraphData, ForceGraphNode, HeroNode, RelationshipEdge } from './types';
import { SearchAndFilter } from './components/SearchAndFilter';
import { StatsPanel } from './components/StatsPanel';
import { HeroDetail } from './components/HeroDetail';
import { Legend } from './components/Legend';
import {
  filterGraphData,
  getNodeColor,
  getNodeSize,
  getLinkColor,
  getLinkWidth,
  getNeighbors
} from './utils/graphUtils';
import './App.css';

function App() {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [filteredData, setFilteredData] = useState<ForceGraphData>({ nodes: [], links: [] });
  const [selectedHero, setSelectedHero] = useState<HeroNode | null>(null);
  const [highlightedNodes, setHighlightedNodes] = useState<Set<string>>(new Set());
  const [highlightedLinks, setHighlightedLinks] = useState<Set<string>>(new Set());
  const [hoverNode, setHoverNode] = useState<ForceGraphNode | null>(null);

  const [filter, setFilter] = useState<FilterState>({
    starGroup: 'all',
    relationTypes: [],
    rankRange: [1, 108],
    factions: [],
    searchText: ''
  });

  const graphRef = useRef<any>();

  // 加载数据
  useEffect(() => {
    fetch('/water_margin_graph_data.json')
      .then(res => res.json())
      .then(data => {
        setGraphData(data);
        setFilteredData({ nodes: data.nodes, links: data.edges });
      })
      .catch(err => console.error('Failed to load graph data:', err));
  }, []);

  // 应用筛选
  useEffect(() => {
    if (!graphData) return;
    const filtered = filterGraphData(graphData, filter);
    setFilteredData(filtered);

    // 清除选中状态
    setSelectedHero(null);
    setHighlightedNodes(new Set());
    setHighlightedLinks(new Set());
  }, [graphData, filter]);

  // 处理节点点击
  const handleNodeClick = useCallback((node: ForceGraphNode) => {
    if (!graphData) return;

    // 查找完整的节点数据
    const fullNode = graphData.nodes.find(n => n.id === node.id);
    if (!fullNode) return;

    setSelectedHero(fullNode);

    // 高亮该节点及其邻居
    const neighbors = getNeighbors(node.id, graphData.edges);
    const highlighted = new Set([node.id, ...neighbors]);
    setHighlightedNodes(highlighted);

    // 高亮相关的边
    const links = new Set<string>();
    graphData.edges.forEach(edge => {
      if (edge.source === node.id || edge.target === node.id) {
        links.add(`${edge.source}-${edge.target}`);
      }
    });
    setHighlightedLinks(links);
  }, [graphData]);

  // 处理节点悬停
  const handleNodeHover = useCallback((node: ForceGraphNode | null) => {
    setHoverNode(node);
  }, []);

  // 获取相关人物列表
  const getRelatedHeroes = useCallback((): { id: string; name: string; relation: string }[] => {
    if (!selectedHero || !graphData) return [];

    const related: { id: string; name: string; relation: string }[] = [];
    graphData.edges.forEach(edge => {
      if (edge.source === selectedHero.id) {
        const target = graphData.nodes.find(n => n.id === edge.target);
        if (target) {
          related.push({
            id: target.id,
            name: target.name,
            relation: edge.label || graphData.relation_types[edge.type] || edge.type
          });
        }
      } else if (edge.target === selectedHero.id) {
        const source = graphData.nodes.find(n => n.id === edge.source);
        if (source) {
          related.push({
            id: source.id,
            name: source.name,
            relation: edge.label || graphData.relation_types[edge.type] || edge.type
          });
        }
      }
    });

    return related;
  }, [selectedHero, graphData]);

  // 绘制节点
  const paintNode = useCallback((node: ForceGraphNode, ctx: CanvasRenderingContext2D) => {
    const size = getNodeSize(node);
    const color = getNodeColor(node, highlightedNodes);

    // 绘制节点圆圈
    ctx.beginPath();
    ctx.arc(node.x!, node.y!, size, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();

    // 绘制边框
    ctx.strokeStyle = highlightedNodes.has(node.id) ? '#d4af37' : 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = highlightedNodes.has(node.id) ? 2 : 1;
    ctx.stroke();

    // 绘制标签
    if (highlightedNodes.has(node.id) || hoverNode?.id === node.id || node.rank <= 10) {
      ctx.font = `${highlightedNodes.has(node.id) ? 'bold ' : ''}12px KaiTi, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e0d5b7';
      ctx.fillText(node.name, node.x!, node.y! + size + 12);
    }
  }, [highlightedNodes, hoverNode]);

  // 绘制边
  const paintLink = useCallback((link: any, ctx: CanvasRenderingContext2D) => {
    const edge = link as RelationshipEdge;
    const color = getLinkColor(edge, highlightedLinks);
    const width = getLinkWidth(edge);

    const source = typeof edge.source === 'object' ? edge.source :
                   filteredData.nodes.find(n => n.id === edge.source);
    const target = typeof edge.target === 'object' ? edge.target :
                   filteredData.nodes.find(n => n.id === edge.target);

    if (!source || !target) return;

    ctx.beginPath();
    ctx.moveTo(source.x!, source.y!);
    ctx.lineTo(target.x!, target.y!);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }, [highlightedLinks, filteredData.nodes]);

  if (!graphData) {
    return (
      <div className="loading-container">
        <div className="loading-text">载入梁山英雄谱...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">水浒传 · 梁山一百零八将关系图谱</h1>
        <div className="app-subtitle">忠义堂石碣天文 聚义厅英雄谱系</div>
      </header>

      <div className="main-content">
        <div className="control-panel">
          <StatsPanel
            graphData={filteredData}
            totalNodes={graphData.nodes.length}
            totalEdges={graphData.edges.length}
          />
          <SearchAndFilter
            graphData={graphData}
            filter={filter}
            onFilterChange={setFilter}
          />
        </div>

        <div className="graph-container">
          <ForceGraph2D
            ref={graphRef}
            graphData={filteredData}
            nodeId="id"
            nodeLabel={(node: any) => `${node.name} - ${node.nickname}`}
            linkSource="source"
            linkTarget="target"
            linkLabel={(link: any) => link.context || link.label}
            onNodeClick={handleNodeClick}
            onNodeHover={handleNodeHover}
            nodeCanvasObject={paintNode}
            linkCanvasObject={paintLink}
            cooldownTicks={100}
            d3AlphaDecay={0.02}
            d3VelocityDecay={0.3}
            backgroundColor="#0a0a0a"
            width={window.innerWidth - (selectedHero ? 360 : 0)}
            height={window.innerHeight}
          />
        </div>

        <Legend relationTypes={graphData.relation_types} />

        {selectedHero && (
          <HeroDetail
            hero={selectedHero}
            relatedHeroes={getRelatedHeroes()}
            onClose={() => {
              setSelectedHero(null);
              setHighlightedNodes(new Set());
              setHighlightedLinks(new Set());
            }}
            onHeroClick={(heroId) => {
              const hero = graphData.nodes.find(n => n.id === heroId);
              if (hero) {
                handleNodeClick(hero as ForceGraphNode);
              }
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;

