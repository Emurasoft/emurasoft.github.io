# EE\_CUSTOM\_BAR\_OPEN

カスタム バーを開きます。同じ位置に既に別のカスタム バーが開いている場合は、新しいカスタム バーがタブとして追加されます。同じクライアント ウィンドウのカスタム バーが既に開いている場合は、そのカスタム バーを手前に表示します。このメッセージを直接送るか、または [Editor\_CustomBarOpen インライン関数](../macro/editor_custombaropen) を使うことができます。

```cpp
EE_CUSTOM_BAR_OPEN
wParam = 0;
lParam = (LPARAM) (CUSTOM_BAR_INFO*) pCustomBarInfo;
```

## パラメーター

`pCustomBarInfo`

[CUSTOM\_BAR\_INFO 構造体](../structure/custom_bar_info) へのポインターを指定します。

## 戻り値

成功すると、カスタム バー ID を返します。この ID は、EE\_CUSTOM\_BAR\_CLOSE メッセージで閉じるときに必要です。失敗すると 0 を返します。同じクライアント ウィンドウのカスタム バーが既に開いている場合は、そのカスタム バーの ID を返します。

## バージョン

Version 6.00 以上で利用できます。
