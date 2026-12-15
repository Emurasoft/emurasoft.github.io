# Item 屬性 (Configs 集合)

為指定索引的組態檢索 [`Config` 對象](../config/index)。

### \[JavaScript\]

```javascript
cfg = editor.Configs.Item( Index );
```

### \[VBScript\]

```vbscript
Set cfg = editor.Configs.Item( Index )
```

## 參數

`Index`

把組態索引指定為以 1 為基準的整數。不能指定組態名稱。

## 示例

### \[JavaScript\]

```javascript
alert( "Name for the first configuration: " + editor.Configs.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first configuration: " & editor.Configs.Item(1).Name
```

## 版本

支持 EmEditor 7.00 或之後的版本。
