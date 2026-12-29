# Configs 屬性 (Editor 物件)

檢索 [`Configs` 集合](../configs/index)。

### \[JavaScript\]

```javascript
cfgs = editor.Configs;
```

### \[VBScript\]

```vbscript
Set cfgs = editor.Configs
```

## 範例

### \[JavaScript\]

以下範例會在輸出列中列出所有組態的名稱。

```javascript
OutputBar.Visible = true;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	OutputBar.writeln( cfgs.Item( i ).Name );
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
