import { useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

function SimpleApp() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });

  useEffect(() => {
    fetch('/water_margin_graph_data.json')
      .then(res => res.json())
      .then(data => {
        console.log('数据加载成功:', data);
        setGraphData({ nodes: data.nodes, links: data.edges });
      })
      .catch(err => console.error('加载失败:', err));
  }, []);

  if (graphData.nodes.length === 0) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0a',
        color: '#d4af37',
        fontSize: '24px',
        fontFamily: 'KaiTi, serif'
      }}>
        载入梁山英雄谱...
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0a' }}>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '20px',
        background: 'rgba(10, 10, 10, 0.95)',
        borderBottom: '2px solid rgba(212, 175, 55, 0.3)',
        zIndex: 100,
        textAlign: 'center',
        color: '#d4af37',
        fontFamily: 'KaiTi, serif'
      }}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>水浒传·梁山一百零八将关系图谱</h1>
        <div style={{ marginTop: '8px', fontSize: '14px', color: '#a0a0a0' }}>
          忠义堂石碣天文 聚义厅英雄谱系
        </div>
      </div>

      <div style={{ paddingTop: '100px', width: '100%', height: '100%' }}>
        <ForceGraph2D
          graphData={graphData}
          nodeId="id"
          nodeLabel="name"
          linkSource="source"
          linkTarget="target"
          backgroundColor="#0a0a0a"
          nodeColor={() => '#d4af37'}
          linkColor={() => 'rgba(150, 150, 150, 0.3)'}
          width={window.innerWidth}
          height={window.innerHeight - 100}
        />
      </div>
    </div>
  );
}

export default SimpleApp;
