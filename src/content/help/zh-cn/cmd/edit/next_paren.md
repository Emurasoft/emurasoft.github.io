# 查找配对的括号命令

## 摘要

移动光标到配对的圆括号/方括号。

## 说明

当光标位于一个圆括号或方括号处时，这个命令将把光标移动到相对应的圆括号或方括号处。如果光标位于圆括号或方括号处所囊括的范围之外，那这个命令会把光标放在相对应的圆括号或方括号之外。如果光标位于圆括号或方括号处所囊括的范围之内，那么它会被放在相对应圆括号或方括号之内。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **水平移动光标**
\> **查找配对的括号**
- 工具栏: ![查找配对的括号按钮](../../images/nextparen.webp)
- 状态栏: 无
- 默认快捷键: CTRL+\]

## 插件命令ID

```
EEID_NEXT_PAREN (4276)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.GoToBrace(false);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace false
```
