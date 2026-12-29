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

状態を調べるコマンドの [コマンド ID](../cmdid/index) を指定します。

`pbChecked`

コマンドがチェックされた状態なら TRUE、チェックされていない状態なら FALSE を格納する BOOL 値へのポインターを指定します。このパラメーターに NULL を指定することはできません。NULL の場合、戻り値は 0 になります。

## 戻り値

実行可能な状態なら 0 以外を返します。実行可能でなければ 0 を返します。
