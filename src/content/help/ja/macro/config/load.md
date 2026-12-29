# Load メソッド (Config オブジェクト)

保存されている構成の設定を読み込み、保存していない変更を破棄します。

### \[JavaScript\]

```javascript
object.Load( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Load [ strName ]
```

## パラメーター

`strName`

オプションです。ロードする構成名を指定します。指定した場合、このオブジェクトの名前は `strName` に変わります。省略する場合は構成名は変更されません。

## 例

### \[JavaScript\]

次の例では、保存されている設定をもう一度読み込み、保存していない変更を取り消します。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Load();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
