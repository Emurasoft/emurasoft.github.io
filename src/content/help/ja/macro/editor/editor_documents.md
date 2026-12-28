# Documents プロパティ (Editor オブジェクト)

現在開いている文書のコレクションを示す [Documents コレクション](../documents/index) を返します。

### \[JavaScript\]

```javascript
docs = editor.Documents;
```

### \[VBScript\]

```vbscript
Set docs = editor.Documents
```

## 例

### \[JavaScript\]

次の例では、グループのすべての文書の名前を表示します。

```javascript
str = "";
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	str += docs.Item( i ).Name + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
