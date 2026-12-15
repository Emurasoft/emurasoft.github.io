# Editor\_LoadConfigA

ANSI文字列で指定する設定を読み直します。このインライン関数を使うか、または [EE\_LOAD\_CONFIGA メッセージ](../message/ee_load_configa) を直接送ることができます。

```cpp
BOOL Editor_LoadConfigA( HWND hwnd, LPCSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szConfigName`

設定の名前を指定します。

## 戻り値

指定した設定が存在する場合は TRUE を返します。そうでなければ FALSE を返します。
