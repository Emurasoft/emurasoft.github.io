# Editor\_Release

プラグインの参照数を1つ減少させます。このインライン関数を使うか、または [EE\_RELEASE メッセージ](../message/ee_release) を直接送ることができます。

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`hInstance`

プラグインのインスタンス ハンドルを指定します。

## 戻り値

プラグインの参照数を1つ減少させた後の参照数を返します。戻り値が 0 以下の場合は、安全に、指定するプラグインを EmEditor
からアンロードできることを示します。
