# Add 方法 (NoWrapList 集合)

新增不在行尾拆開的單字。

### \[JavaScript\]

```javascript
list.Add( sName, bEnabled );
```

### \[VBScript\]

```vbscript
list.Add sName, bEnabled
```

## 參數

`sName`

指定要新增的項目名稱。

`bEnabled`

指定是否啟用項目。

## 備註

如果已存在同名 (不區分大小寫) 的項目，此方法會變更該項目是否啟用，而不是新增項目。

## 範例

### \[JavaScript\]

以下範例會新增不在行尾拆開的單字。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
