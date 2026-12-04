# Run メソッド (Shell オブジェクト)

新規プロセスでプログラムを実行します。

## 

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( strCommand, nWindowStyle, bWaitOnReturn, strParameter, strFolder );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( strCommand, nWindowStyle, bWaitOnReturn, strParameter, strFolder )
```

## パラメーター

_strCommand_

コマンドを指定します。通常、プログラム ファイルの完全パスと名前になります。

_nWindowStyle_

プログラム ウィンドウの表示方法を指示する整数値を指定します。このパラメーターは省略できます。このパラメーターは次の値のいずれかになります。

|     |     |
| --- | --- |
| 値 | 説明 |
| 1 | ウィンドウをアクティブにして表示します。ウィンドウが最小化または最大化されている場合、システムは元のサイズと位置に復元します。 |
| 2 | ウィンドウをアクティブにして最小化ウィンドウで表示します。 |
| 3 | ウィンドウをアクティブにして最大化ウィンドウで表示します。 |
| 4 | ウィンドウを最近のサイズと位置で表示します。アクティブなウィンドウはアクティブなまま残ります。 |

_bWaitOnReturn_

スクリプトが、プログラムの終了するの待ってから次のステートメントを実行するかどうかを指定するブーリアン型を指定します。このパラメーターは省略できます。

_strParameter_

コマンド ラインとして渡したいパラメーターを指定します。このパラメーターは省略できます。

_strFolder_

初期のディレクトリを指定します。このパラメーターは省略できます。

## 例

### \[JavaScript\]

```javascript
nAttr = shell.Run( "C:\\\\Windows\\\\calc.exe", 1 );
```

### \[VBScript\]

```vbscript
nAttr = shell.Run( "C:\\Test\\file.txt" )
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
