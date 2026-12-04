# SetFileAttributes メソッド (Shell オブジェクト)

指定するファイルまたはフォルダーの属性を設定します。

## 

### \[JavaScript\]

```javascript
shell.SetFileAttributes( strFile, nAttr );
```

### \[VBScript\]

```vbscript
shell.SetFileAttributes strFile, nAttr
```

## パラメーター

_strFile_

属性を設定するファイルまたはフォルダーの完全パス。

_nAttr_

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| 値 | 説明 |
| 0 | 通常 |
| 1 | 書き換え禁止 |
| 2 | 隠しファイル |
| 4 | システム |
| 32 | アーカイブ |

## 例

### \[JavaScript\]

```javascript
shell.SetFileAttributes( "C:\\\\Test\\\\file.txt" );
```

### \[VBScript\]

```vbscript
shell.SetFileAttributes "C:\\Test\\file.txt"
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
