# Configs 属性 (Editor 对象)

检索 [`Configs` 集合](../configs/index)。

### \[JavaScript\]

```javascript
cfgs = editor.Configs;
```

### \[VBScript\]

```vbscript
Set cfgs = editor.Configs
```

## 示例

### \[JavaScript\]

下面的示例在输出栏中列出所有配置的名称。

```javascript
OutputBar.Visible = true;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	OutputBar.writeln( cfgs.Item( i ).Name );
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
