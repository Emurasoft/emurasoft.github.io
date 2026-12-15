# Item プロパティ (Configs コレクション)

指定するインデックスの設定の [Config オブジェクト](../config/index) を取得します。

### \[JavaScript\]

```javascript
cfg = editor.Configs.Item( Index );
```

### \[VBScript\]

```vbscript
Set cfg = editor.Configs.Item( Index )
```

## パラメーター

`Index`

設定のインデックスを 1 を基底とする整数で指定します。設定名は指定できません。

## 例

### \[JavaScript\]

```javascript
alert( "最初の設定の名前: " + editor.Configs.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "最初の設定の名前: " & editor.Configs.Item(1).Name
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
