# EE\_QUERY\_STATUS

指定するコマンドIDが実行可能か、またはチェックされた状態かを調べます。このメッセージを直接送るか、または
[Editor\_QueryStatus インライン関数](../macro/editor_querystatus) を使うことができます。

```cpp
EE_QUERY_STATUS
wParam = (WPARAM) (UINT) nCmdID;
lParam = (LPARAM) (BOOL*) pbChecked;
```

## パラメーター

`nCmdID`

実行するコマンドの [コマンド ID](../cmdid/index) を指定します。

`pbChecked`

チェックされた状態を示すBOOL値へのポインターを示します。このパラメーターに NULL を指定することはできません。NULL の場合、戻り値は 0 になります。

## 戻り値

実行可能な状態なら 0 以外を返します。実行可能でなければ 0 を返します。
