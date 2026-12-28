# OpenFile メソッド (Editor オブジェクト)

既存のファイルを開きます。

### \[JavaScript\]

```javascript
editor.OpenFile( strFileName[, nEncoding[, nFlags]] );
```

### \[VBScript\]

```vbscript
editor.OpenFile strFileName[, nEncoding[, nFlags]]
```

## パラメーター

`strFileName`

開く既存のファイル名を完全パスで指定します。

`nEncoding`

開くファイルのエンコードを指定します。 [エンコード定数](../const/const_encoding) から選択するか、または
Windows で使用されるエンコードを指定します。0 を指定するか、または省略すると、開くファイルの拡張子に関連付けられた構成のプロパティで指定されているエンコードで開きます。

`nFlags`

次の値の組み合わせを指定します。nEncoding が 0 または省略されている場合は、eeOpenDetectUnicode、eeOpenDetectUTF8、eeOpenDetectCharset、eeOpenDetectAll は無視されます。

|     |     |
| --- | --- |
| eeOpenAllowNewWindow | 既に開かれている文書が無題でないか、または変更されている場合、新しいウィンドウで開きます。 |
| eeOpenDetectUnicode | Unicode サイン (BOM) を検出します。 |
| eeOpenDetectUTF8 | UTF-8 を自動検出します。 |
| eeOpenDetectCharset | HTML/XML の Charset を検出します。 |
| eeOpenDetectAll | すべて自動検出します。 |
| eeUseDiskMode | ファイルを開く際、ディスク モードを使用します。 |
| eeDontUseDiskMode | ファイルを開く際、ディスク モードを使用しません。eeUseDiskMode も eeDontUseDiskMode も指定されていない場合、EmEditor は開こうとするファイルのサイズによって自動的にディスク モードを使用するかどうかを選択します。 |

## 解説

ファイルを開けない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、ファイルを UTF-8 として開きます。

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingUTF8, eeOpenAllowNewWindow );
```

次の例では、UTF-8 と Unicode サイン (BOM) を自動的に検出して、ファイルを開きます。

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingSystemDefault, eeOpenAllowNewWindow | eeOpenDetectUnicode | eeOpenDetectUTF8 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。ただし、Version 5.00 以上で nEncoding、nFlags を省略することができます。
