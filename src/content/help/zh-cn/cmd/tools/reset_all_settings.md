# 重置所有设定命令

## 摘要

重置所有 EmEditor 设置并重启 EmEditor。

## 说明

重置所有 EmEditor 设置并重启EmEditor。在你确认后，EmEditor 会关闭所有文档（提示你保存已修改的文档），然后在不恢复工作区的情况下重新启动。

## 运行方法

- 默认菜单: **工具** \> **重置所有设置**
- [所有命令](all_commands): **工具**
\> **重置所有设定**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_RESET_ALL (3860)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3860);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3860
```
