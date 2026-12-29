# 外掛程式和多個視窗 (教學)

EmEditor 可以有多個視窗，而所有視窗都使用同一份 DLL。 {{win}}

## 單一視窗的資料

框架會為每個視窗建立一個您的類別的物件，並在視窗關閉時刪除該物件。請將屬於單一視窗的資料放在類別中：

```cpp
class CMyFrame : public CETLFrame<CMyFrame>
{
	// ...
	int m_nCount = 0;
};
```

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	m_nCount++;
	WCHAR sz[80];
	swprintf_s( sz, L"This window ran the plug-in %d times.", m_nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

每個視窗都有自己的數字。在類別中，`m_hWnd` 是視窗 (框架視窗) 的控制代碼。在大多數函式中，您可以使用它來代替 `hwndView`。

## 所有視窗的資料

全域變數和靜態變數由處理程序的所有視窗共用。如果外掛程式一次只能在一個視窗中執行，請將 `_ALLOW_MULTIPLE_INSTANCES` 設為 FALSE。

## 尋找物件

在視窗程序或對話方塊程序中，您只有視窗控制代碼。使用框架的這個函式可以取得物件：

```cpp
CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwnd ) );
```

`GetFrame` 適用於屬於 EmEditor 視窗的所有視窗：檢視、自訂列和對話方塊。在視窗關閉的過程中，它可能會傳回 NULL，因此請檢查結果。

## 物件和外掛程式的結束

使用者可以在 EmEditor 執行期間移除或關閉外掛程式。`EVENT_CLOSE_FRAME` 傳送時，請關閉您的視窗、停止計時器和執行緒，並釋放記憶體。如果 DLL 卸載之後仍有程式碼在執行，EmEditor 就會停止運作。

## 另請參閱

- [框架函式](../framework/index)
- [回應事件 (教學)](events)
- [儲存設定 (教學)](settings)
- [外掛程式參考的用語](../terms)
