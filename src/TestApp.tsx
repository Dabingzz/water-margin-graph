import { useState, useEffect } from 'react';

function TestApp() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('开始加载数据...');
    fetch('/water_margin_graph_data.json')
      .then(res => {
        console.log('数据响应:', res.status);
        return res.json();
      })
      .then(data => {
        console.log('数据加载成功:', data);
        setData(data);
      })
      .catch(err => {
        console.error('数据加载失败:', err);
        setError(err.message);
      });
  }, []);

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>错误</h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ padding: '20px', color: 'white', background: '#0a0a0a', minHeight: '100vh' }}>
        <h1>载入中...</h1>
        <p>正在加载梁山英雄谱数据...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', color: 'white', background: '#0a0a0a', minHeight: '100vh' }}>
      <h1>水浒传·梁山一百零八将关系图谱</h1>
      <p>数据加载成功！</p>
      <p>节点数量: {data.nodes?.length || 0}</p>
      <p>边数量: {data.edges?.length || 0}</p>
    </div>
  );
}

export default TestApp;
