# Config プロパティ (Document オブジェクト)

[Config オブジェクト](../config/index) を取得します。

### \[JavaScript\]

```javascript
cfg = document.Config;
```

### \[VBScript\]

```vbscript
Set cfg = document.Config
```

## 解説

このプロパティは、アクティブな文書の構成を取得します。

## 例

### \[JavaScript\]

次の例では、現在の構成のタブのサイズを 4 に設定し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
