import React from 'react';
import type { ForceGraphData } from '../types';
import './StatsPanel.css';

interface StatsPanelProps {
  graphData: ForceGraphData;
  totalNodes: number;
  totalEdges: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  graphData,
  totalNodes,
  totalEdges
}) => {
  const tiangang = graphData.nodes.filter(n => n.star_group === '天罡星').length;
  const disha = graphData.nodes.filter(n => n.star_group === '地煞星').length;

  return (
    <div className="stats-panel">
      <div className="stat-card">
        <div className="stat-label">人物总数</div>
        <div className="stat-value">{graphData.nodes.length}/{totalNodes}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">关系总数</div>
        <div className="stat-value">{graphData.links.length}/{totalEdges}</div>
      </div>
      <div className="stat-card tiangang">
        <div className="stat-label">天罡星</div>
        <div className="stat-value">{tiangang}</div>
      </div>
      <div className="stat-card disha">
        <div className="stat-label">地煞星</div>
        <div className="stat-value">{disha}</div>
      </div>
    </div>
  );
};
