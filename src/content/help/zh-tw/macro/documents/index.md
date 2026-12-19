# Documents 集合

Documents 集合在一個框架視窗中提供文件對象的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](documents_count) | 檢索文件的數目。 |
| [`Item`](documents_item) | 為指定索引的文件檢索文件對象。 |

## 範例

### \[JavaScript\]

```javascript
docs = new Enumerator( editor.Documents );
for( ; !docs.atEnd(); docs.moveNext() ){
doc = docs.item();
alert( doc.Name );
}
```

### \[VBScript\]

```vbscript
For Each doc In editor.Documents
alert doc.FullName
Next
```

## 版本

支援 EmEditor 5.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
documents_count
documents_item
```
