# Run メソッド (Shell オブジェクト)

新規プロセスでプログラムを実行します。

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] )
```

## パラメーター

`strCommand`

コマンドを指定します。通常、プログラム ファイルの完全パスと名前になります。

`nWindowStyle`

プログラム ウィンドウの表示方法を指示する整数値を指定します。このパラメーターは省略できます。このパラメーターは次の値のいずれかになります。

|     |     |
| --- | --- |
| 値 | 説明 |
| 1 | ウィンドウをアクティブにして表示します。ウィンドウが最小化または最大化されている場合、システムは元のサイズと位置に復元します。 |
| 2 | ウィンドウをアクティブにして最小化ウィンドウで表示します。 |
| 3 | ウィンドウをアクティブにして最大化ウィンドウで表示します。 |
| 4 | ウィンドウを最近のサイズと位置で表示します。アクティブなウィンドウはアクティブなまま残ります。 |

`bWaitOnReturn`

スクリプトが、プログラムの終了を待ってから次のステートメントを実行するかどうかを指定するブーリアン型を指定します。このパラメーターは省略できます。

`strParameter`

コマンド ラインとして渡したいパラメーターを指定します。このパラメーターは省略できます。

`strFolder`

初期のディレクトリを指定します。このパラメーターは省略できます。

## 解説

`nWindowStyle` が 0 または省略された場合は、1 が使用されます。 `strCommand` には、文書ファイルや URL を指定することもでき、関連付けられたプログラムで開かれます。プログラムを実行できない場合は、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( "C:\\Windows\\calc.exe", 1 );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( "C:\Windows\calc.exe", 1 )
```

## 戻り値

`bWaitOnReturn` が true の場合は、プログラムの終了コードを返します。 `bWaitOnReturn` が false の場合、戻り値は使用されません。

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
