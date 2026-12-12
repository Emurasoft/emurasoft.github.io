# IPv6 地址降序排序命令

## 摘要

把当前列中的 IPv6 地址按降序排序。

## 说明

把当前列中的 IPv6 地址按降序排序。IPv6 地址必须采用 RFC 5952 推荐的规范文本表示形式。在配置属性 [**链接** 页面](../../dlg/properties/link/index)的 **活动字符串** 列表框中启用 **IPv6 地址**，让您能区分 IPv6 地址的文本。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **排序** \> **IPv6 地址降序排序**
- [所有命令](../tools/all_commands): **排序** \> **IPv6 地址降序排序**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SORT_IPV6_D (4037)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4037);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4037
```
