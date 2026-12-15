# Editor\_ExecCommand

指定するコマンドIDを実行します。このインライン関数を使うか、または [EE\_EXEC\_COMMAND](../message/ee_exec_command) メッセージを直接送ることができます。

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

実行するIDの [コマンドID](../cmdid/index) を指定します。

## 戻り値

戻り値は利用されません。
