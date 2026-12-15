# GetFileAttributes メソッド (Shell オブジェクト)

指定するファイルまたはフォルダーの属性を返します。

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( strFile );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( strFile )
```

## パラメーター

`strFile`

属性を取得するファイルまたはフォルダーの完全パス。

## 例

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( "C:\Test\file.txt" )
```

## 戻り値

次の値の組み合わせを返します。

|     |     |
| --- | --- |
| 値 | 説明 |
| 1 | 書き換え禁止 |
| 2 | 隠しファイル |
| 4 | システム |
| 16 | ディレクトリ |
| 32 | アーカイブ |
| 128 | 通常 (他の属性が設定されていない) |
| 256 | 一時ファイル |
| 512 | スパース ファイル |
| 1024 | 再解析ポイント |
| 2048 | 圧縮 |
| 4096 | オフライン |
| 8192 | インデックス対象外 |
| 16384 | 暗号化 |

ファイルまたはフォルダーが存在しない場合は、エラーが発生します。

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
