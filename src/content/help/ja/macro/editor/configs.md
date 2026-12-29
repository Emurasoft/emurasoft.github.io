# Configs プロパティ (Editor オブジェクト)

[Configs コレクション](../configs/index) を返します。

### \[JavaScript\]

```javascript
cfgs = editor.Configs;
```

### \[VBScript\]

```vbscript
Set cfgs = editor.Configs
```

## 例

### \[JavaScript\]

次の例では、すべての構成の名前の一覧を、アウトプット バーに表示します。

```javascript
OutputBar.Visible = true;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	OutputBar.writeln( cfgs.Item( i ).Name );
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
