# Editor\_GetVersion

バージョン番号を返します。このインライン関数を使うか、または [EE\_GET\_VERSION メッセージ](../message/ee_get_version) を直接送ることができます。

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pnProductType`

製品タイプを取得する UINT 変数へのポインターを指定します。次のうちいずれかの値になります。

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 戻り値

メジャー バージョン番号に 10000 を乗じた値、マイナー バージョン番号に 1000 を乗じた値、およびバージョン番号の 3 番目の部分の合計を返します。例えば、バージョン番号が 25.1.907 の場合、返り値は 251907 になります。
