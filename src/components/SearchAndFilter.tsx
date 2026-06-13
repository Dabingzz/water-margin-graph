import React, { useState } from 'react';
import type { FilterState, GraphData } from '../types';
import { getAllFactions, getAllRelationTypes } from '../utils/graphUtils';
import './SearchAndFilter.css';

interface SearchAndFilterProps {
  graphData: GraphData;
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  graphData,
  filter,
  onFilterChange
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const factions = getAllFactions(graphData.nodes);
  const relationTypes = getAllRelationTypes(graphData.edges);

  return (
    <div className="search-filter-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="搜索人物（姓名、绰号、星号、标签）"
          value={filter.searchText}
          onChange={(e) => onFilterChange({ ...filter, searchText: e.target.value })}
          className="search-input"
        />
        <button
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? '收起筛选' : '展开筛选'}
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>星组：</label>
            <select
              value={filter.starGroup}
              onChange={(e) =>
                onFilterChange({
                  ...filter,
                  starGroup: e.target.value as FilterState['starGroup']
                })
              }
            >
              <option value="all">全部</option>
              <option value="天罡星">天罡星</option>
              <option value="地煞星">地煞星</option>
            </select>
          </div>

          <div className="filter-group">
            <label>排名范围：</label>
            <input
              type="number"
              min="1"
              max="108"
              value={filter.rankRange[0]}
              onChange={(e) =>
                onFilterChange({
                  ...filter,
                  rankRange: [parseInt(e.target.value) || 1, filter.rankRange[1]]
                })
              }
              className="rank-input"
            />
            <span> - </span>
            <input
              type="number"
              min="1"
              max="108"
              value={filter.rankRange[1]}
              onChange={(e) =>
                onFilterChange({
                  ...filter,
                  rankRange: [filter.rankRange[0], parseInt(e.target.value) || 108]
                })
              }
              className="rank-input"
            />
          </div>

          <div className="filter-group">
            <label>阵营筛选：</label>
            <div className="checkbox-group">
              {factions.slice(0, 10).map(faction => (
                <label key={faction} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filter.factions.includes(faction)}
                    onChange={(e) => {
                      const newFactions = e.target.checked
                        ? [...filter.factions, faction]
                        : filter.factions.filter(f => f !== faction);
                      onFilterChange({ ...filter, factions: newFactions });
                    }}
                  />
                  {faction}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>关系类型：</label>
            <div className="checkbox-group">
              {Object.entries(graphData.relation_types).slice(0, 8).map(([type, label]) => (
                <label key={type} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filter.relationTypes.includes(type)}
                    onChange={(e) => {
                      const newTypes = e.target.checked
                        ? [...filter.relationTypes, type]
                        : filter.relationTypes.filter(t => t !== type);
                      onFilterChange({ ...filter, relationTypes: newTypes });
                    }}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          <button
            className="reset-button"
            onClick={() =>
              onFilterChange({
                starGroup: 'all',
                relationTypes: [],
                rankRange: [1, 108],
                factions: [],
                searchText: ''
              })
            }
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
};
