# Configs コレクション

Configs コレクションは、構成 ( [Config オブジェクト](../config/index)) のコレクションを提供します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | 構成の数を取得します。 |
| [`Item`](item) | 指定するインデックスの構成の [Config オブジェクト](../config/index) を取得します。 |

## 例

### \[JavaScript\]

```javascript
cfgs = new Enumerator( editor.Configs );
for( ; !cfgs.atEnd(); cfgs.moveNext() ){
cfg = cfgs.item();
alert( cfg.Name );
}
```

### \[VBScript\]

```vbscript
For Each cfg In editor.Configs
alert cfg.Name
Next
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
