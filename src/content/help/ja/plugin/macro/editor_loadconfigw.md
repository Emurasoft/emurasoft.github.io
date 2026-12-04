# Editor\_LoadConfigW

Unicode文字列で指定する設定を読み直します。このインライン関数を使うか、または
[EE\_LOAD\_CONFIGW メッセージ](../message/ee_load_configw) を直接送ることができます。

```cpp
Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## パラメーター

_hwnd_

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

_szConfigName_

設定の名前を指定します。

## 戻り値

戻り値は利用されません。
