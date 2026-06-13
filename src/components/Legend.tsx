import React, { useState } from 'react';
import './Legend.css';

interface LegendProps {
  relationTypes: Record<string, string>;
}

export const Legend: React.FC<LegendProps> = ({ relationTypes }) => {
  const [collapsed, setCollapsed] = useState(false);

  const mainRelationTypes = [
    'sworn_brothers',
    'kinship',
    'spouse',
    'trusted_friend',
    'same_faction'
  ];

  return (
    <div className={`legend-container ${collapsed ? 'collapsed' : ''}`}>
      <div className="legend-header" onClick={() => setCollapsed(!collapsed)}>
        <span>图例说明</span>
        <span className="legend-toggle">{collapsed ? '▼' : '▲'}</span>
      </div>

      {!collapsed && (
        <div className="legend-content">
          <div className="legend-section">
            <h4>节点颜色</h4>
            <div className="legend-item">
              <div className="node-sample" style={{ background: '#d4af37' }}></div>
              <span>核心人物 (前5位)</span>
            </div>
            <div className="legend-item">
              <div className="node-sample" style={{ background: '#c9502d' }}></div>
              <span>天罡星</span>
            </div>
            <div className="legend-item">
              <div className="node-sample" style={{ background: '#4a90c9' }}></div>
              <span>地煞星</span>
            </div>
          </div>

          <div className="legend-section">
            <h4>节点大小</h4>
            <div className="legend-item">
              <div className="node-sample large"></div>
              <span>核心人物</span>
            </div>
            <div className="legend-item">
              <div className="node-sample medium"></div>
              <span>天罡星</span>
            </div>
            <div className="legend-item">
              <div className="node-sample small"></div>
              <span>地煞星</span>
            </div>
          </div>

          <div className="legend-section">
            <h4>主要关系</h4>
            {mainRelationTypes.map(type => (
              <div key={type} className="legend-item">
                <div
                  className="edge-sample"
                  style={{
                    background: type === 'sworn_brothers' ? 'rgba(212, 175, 55, 0.6)' :
                               type === 'kinship' ? 'rgba(201, 80, 45, 0.6)' :
                               type === 'spouse' ? 'rgba(201, 80, 45, 0.8)' :
                               type === 'trusted_friend' ? 'rgba(74, 144, 201, 0.6)' :
                               'rgba(150, 150, 150, 0.4)'
                  }}
                ></div>
                <span>{relationTypes[type] || type}</span>
              </div>
            ))}
          </div>

          <div className="legend-section">
            <h4>操作说明</h4>
            <div className="legend-tip">• 点击节点查看人物详情</div>
            <div className="legend-tip">• 悬停边查看关系说明</div>
            <div className="legend-tip">• 拖拽节点调整位置</div>
            <div className="legend-tip">• 滚轮缩放画布</div>
          </div>
        </div>
      )}
    </div>
  );
};
