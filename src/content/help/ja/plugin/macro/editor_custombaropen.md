# Editor\_CustomBarOpen

カスタム バーを開きます。同じ位置に既に別のカスタム バーが開いている場合は、新しいカスタム バーがタブとして追加されます。同じクライアント ウィンドウのカスタム バーが既に開いている場合は、そのカスタム バーを手前に表示します。このインライン関数を使うか、または [EE\_CUSTOM\_BAR\_OPEN メッセージ](../message/ee_custom_bar_open) を直接送ることができます。

```cpp
UINT Editor_CustomBarOpen( HWND hwnd, CUSTOM_BAR_INFO* pCustomBarInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pCustomBarInfo`

[CUSTOM\_BAR\_INFO 構造体](../structure/custom_bar_info) へのポインターを指定します。

## 戻り値

成功すると、カスタム バー ID を返します。この ID は、Editor\_CustomBarClose インライン関数で閉じるときに必要です。失敗すると 0 を返します。同じクライアント ウィンドウのカスタム バーが既に開いている場合は、そのカスタム バーの ID を返します。

## 例

使用例については、[カスタム バーを作成する (チュートリアル)](../tutorial/custom_bar)を参照してください。

## バージョン

Version 6.00 以上で利用できます。
