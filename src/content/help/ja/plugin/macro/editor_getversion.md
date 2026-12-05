# Editor\_GetVersion

バージョン番号を返します。このインライン関数を使うか、または [EE\_GET\_VERSION メッセージ](../message/ee_get_version) を直接送ることができます。

```cpp
Editor_GetVersion( HWND hwnd );
Editor_GetVersionEx( HWND hwnd, int* pnProductType );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pnProductType`

製品タイプを取得する int 変数へのポインターを指定します。次のうちいずれかの値になります。

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_STD | EmEditor Standard |

## 戻り値

バージョン番号に 10000 を乗じた値を返します。例えば、バージョン番号が 25.1.907 の場合、返り値は 251907 になります。
