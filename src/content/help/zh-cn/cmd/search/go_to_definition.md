# 转到定义命令 {{win}}

## 摘要

转到符号定义。

## 说明

打开定义光标处符号的文件，并将光标移动到定义处。定义通过语言服务器协议查找。

只有在当前配置属性的 [**语言服务器** 页面](../../dlg/properties/language_server/index) 中启用了支持此功能的语言服务器时，此命令才可用。

## 运行方法

- 默认菜单: **搜索** \> **转到定义**
- [所有命令](../tools/all_commands): **搜索** \> **转到定义**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_GO_TO_DEFINITION (23242)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23242);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23242
```
