# General プロパティ (Config オブジェクト)

[GeneralProp オブジェクト](../general_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.General;
```

### \[VBScript\]

```vbscript
Set obj = object.General
```

## 例

### \[JavaScript\]

次の例では、ルーラーと行番号を表示します。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
