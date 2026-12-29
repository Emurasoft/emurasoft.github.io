# Text プロパティ (OutputBar オブジェクト)

アウトプット バー内のすべてのテキストを取得します。

### \[JavaScript\]

```javascript
str = OutputBar.Text;
```

### \[VBScript\]

```vbscript
str = OutputBar.Text
```

## 解説

アウトプット バーがまだ作成されていない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、アウトプット バーの内容を新しい文書にコピーします。

```javascript
str = OutputBar.Text;
editor.NewFile();
document.write( str );
```

## バージョン

EmEditor Professional Version 20.5 以上で利用できます。
