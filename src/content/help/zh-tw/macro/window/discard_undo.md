# DiscardUndo 屬性 (Window 物件)

返回或設定 EmEditor 是否捨棄復原資訊以提高取代、插入或刪除的速度。

### \[JavaScript\]

```javascript
b = DiscardUndo;
DiscardUndo = b;
```

### \[VBScript\]

```vbscript
b = DiscardUndo
DiscardUndo = b
```

## 備註

巨集結束時，此屬性會重設為 false。如果 Window 物件不是 EmEditor 視窗，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會在非常大的檔案中取代字串，而不保留復原資訊。

```javascript
DiscardUndo = true;
document.selection.Replace( "apple", "orange", eeReplaceAll );
DiscardUndo = false;
```

## 版本

支援 EmEditor 14.4 或之後的版本。
