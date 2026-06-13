# 贡献指南

感谢你对《水浒传·梁山一百零八将关系图谱》项目的关注！我们欢迎任何形式的贡献。

## 🤝 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议：

1. 在 [Issues](../../issues) 中搜索，确保问题未被报告
2. 创建新的 Issue，清楚地描述问题
3. 如果是 bug，请提供：
   - 复现步骤
   - 期望行为
   - 实际行为
   - 截图（如果适用）
   - 浏览器和版本

### 提交代码

1. **Fork 项目**
   ```bash
   # 点击页面右上角的 Fork 按钮
   ```

2. **克隆你的 Fork**
   ```bash
   git clone https://github.com/your-username/water-margin-graph.git
   cd water-margin-graph
   ```

3. **创建特性分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

4. **安装依赖**
   ```bash
   npm install
   ```

5. **进行修改**
   - 编写代码
   - 确保代码符合项目规范
   - 添加必要的注释

6. **测试你的修改**
   ```bash
   npm run dev
   # 在浏览器中测试
   ```

7. **提交修改**
   ```bash
   git add .
   git commit -m "feat: 添加某某功能"
   # 或
   git commit -m "fix: 修复某某问题"
   ```

8. **推送到你的 Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

9. **创建 Pull Request**
   - 访问你的 Fork 页面
   - 点击 "New Pull Request"
   - 填写 PR 描述
   - 提交 PR

## 📝 代码规范

### 提交信息规范

使用语义化提交信息：

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

示例：
```
feat: 添加最短路径查询功能
fix: 修复节点点击无响应的问题
docs: 更新 README 安装说明
style: 格式化代码
```

### TypeScript 规范

- 使用 `type` 关键字导入类型
- 为函数参数和返回值添加类型注解
- 避免使用 `any` 类型
- 使用有意义的变量名

### React 规范

- 使用函数组件和 Hooks
- 组件命名使用 PascalCase
- Props 接口命名为 `ComponentNameProps`
- 使用 `React.FC` 类型
- 合理使用 `useCallback` 和 `useMemo` 优化性能

### CSS 规范

- 使用语义化的类名
- 遵循 BEM 命名规范（如果适用）
- 避免使用 `!important`
- 使用 CSS 变量定义颜色

## 🎨 设计规范

### 视觉风格

- 保持深色古典风格
- 使用项目定义的配色方案：
  - 金色：`#d4af37`
  - 暗红：`#c9502d`
  - 蓝色：`#4a90c9`
  - 深黑：`#0a0a0a`
- 使用楷体字体

### 交互设计

- 保持操作的一致性
- 提供清晰的视觉反馈
- 确保响应时间在可接受范围内
- 考虑无障碍访问

## 🧪 测试

虽然项目目前没有自动化测试，但请确保：

- 在主流浏览器中测试（Chrome、Firefox、Safari、Edge）
- 测试不同屏幕尺寸
- 测试边界情况
- 确保没有控制台错误

## 📚 文档

如果你的贡献涉及：

- 新功能：更新 README.md
- 配置变更：更新相关文档
- API 变更：更新类型定义和注释

## 🤔 需要帮助？

- 查看 [README.md](README.md) 了解项目基础
- 查看 [Issues](../../issues) 了解已知问题
- 通过 Issues 提问

## 📜 许可证

贡献代码即表示你同意将代码以 MIT 许可证发布。

---

再次感谢你的贡献！🎉
