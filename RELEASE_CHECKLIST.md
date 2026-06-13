# 开源发布检查清单

在将项目推送到 GitHub 开源之前，请确认以下事项：

## ✅ 必备文件

- [x] **README.md** - 完整的项目说明文档
- [x] **LICENSE** - MIT 开源许可证
- [x] **.gitignore** - Git 忽略规则
- [x] **CONTRIBUTING.md** - 贡献指南
- [x] **package.json** - 项目配置和依赖

## 🔒 敏感信息检查

- [ ] 确认没有 API 密钥
- [ ] 确认没有数据库密码
- [ ] 确认没有个人邮箱（除了公开联系方式）
- [ ] 确认没有内部服务器地址
- [ ] 检查 Git 历史中是否有敏感信息

## 📝 文档检查

- [ ] README.md 中的所有链接可访问
- [ ] 安装和运行步骤准确无误
- [ ] 功能说明清晰完整
- [ ] 截图和示例准确

## 🧪 功能测试

- [ ] `npm install` 可以正常安装
- [ ] `npm run dev` 可以启动开发服务器
- [ ] `npm run build` 可以成功构建
- [ ] 在 Chrome 中测试通过
- [ ] 在 Firefox 中测试通过
- [ ] 控制台无错误信息

## 📦 代码质量

- [ ] 移除所有 `console.log` 调试代码
- [ ] 移除未使用的导入和变量
- [ ] 代码格式统一
- [ ] 注释准确完整

## 🎨 视觉检查

- [ ] 所有图片和资源文件加载正常
- [ ] 样式在不同浏览器中一致
- [ ] 响应式布局工作正常
- [ ] 没有布局错位或重叠

## 📄 法律和版权

- [ ] 确认所有数据来源合法
- [ ] 确认使用的库都是开源的
- [ ] LICENSE 文件完整
- [ ] 版权信息准确

## 🚀 GitHub 准备

- [ ] 创建 GitHub 仓库
- [ ] 设置仓库描述
- [ ] 添加主题标签（topics）
- [ ] 设置仓库为 Public

## 📢 推广准备

- [ ] 准备项目截图
- [ ] 准备演示 GIF（可选）
- [ ] 撰写发布说明
- [ ] 准备社交媒体文案

## 🔄 Git 操作

### 首次推送

```bash
# 1. 初始化 Git 仓库（如果还没有）
git init

# 2. 添加所有文件
git add .

# 3. 提交
git commit -m "feat: 初始提交 - 水浒传梁山一百零八将关系图谱"

# 4. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/your-username/water-margin-graph.git

# 5. 推送到 GitHub
git branch -M main
git push -u origin main
```

### 推送后

- [ ] 在 GitHub 上查看项目是否正常显示
- [ ] 测试 Clone 和安装流程
- [ ] 设置 GitHub Pages（如果需要）
- [ ] 添加 About 描述和网站链接

## 📊 建议的 GitHub Topics

建议添加以下标签（在仓库设置中）：

```
react
typescript
vite
data-visualization
force-graph
water-margin
chinese-literature
character-relationship
knowledge-graph
d3
graph-visualization
interactive-visualization
```

## 🎯 发布后

- [ ] 在社交媒体分享
- [ ] 在相关技术论坛发布
- [ ] 向相关策展项目提交（如 Awesome Lists）
- [ ] 持续维护和更新

---

## ✨ 完成！

恭喜！你的项目已经准备好开源了！

记住：
- 及时回复 Issues 和 Pull Requests
- 保持代码质量
- 定期更新文档
- 感谢每一位贡献者

祝项目成功！🎉
