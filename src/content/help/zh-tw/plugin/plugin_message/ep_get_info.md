# EP\_GET\_INFO

檢索有關外掛程式的資訊。

```
EP_GET_INFO
hwnd = hwndParent;
wParam = flag;
lParam = 0;
```

## 參數

`hwndParent`

EmEditor 框架視窗或 EmEditor 檢視的視窗控制代碼。

`flag`

指定被請求的資訊類型。它是下列值之一。

| 值 | 含義 |
| --- | --- |
| EPGI\_ALLOW\_OPEN\_SAME\_GROUP | 如果外掛程式允許 EmEditor 在同一個群組中開啟新檔案，則返回 TRUE。 |
| EPGI\_ALLOW\_MULTIPLE\_INSTANCES | 如果外掛程式支援多個執行個體，則返回 TRUE。要允許外掛程式同時在多個框架視窗中執行，這個訊息應該返回 TRUE。請注意，當多個執行個體執行時，全域變數是共用的。 |
| EPGI\_MAX\_EE\_VERSION | 返回支援的 EmEditor 的最新版本號 \* 1000。EmEditor 不會傳送。 |
| EPGI\_MIN\_EE\_VERSION | 返回支援的 EmEditor 最舊的版本號 \* 1000。EmEditor 不會傳送。 |
| EPGI\_SUPPORT\_EE\_PRO | 如果支援 EmEditor Professional，則返回 TRUE。EmEditor 不會傳送。 |
| EPGI\_SUPPORT\_EE\_STD | 如果支援 EmEditor Standard，則返回 TRUE。EmEditor 不會傳送。 |
| EPGI\_USE\_CUSTOM\_BAR | 如果外掛程式顯示自訂列，則返回 TRUE。該外掛程式會與其他自訂列一起列在[自訂列選項](../../cmd/window/pane_menu)功能表中。(支援 25.1 或之後的版本) |

## 返回值

返回值取決於旗標參數。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_ALLOW_OPEN_SAME_GROUP`、`_ALLOW_MULTIPLE_INSTANCES`、`_USE_CUSTOM_BAR`。請參閱[所需的成員變數](../member_variables/index)。

## 範例

如果不使用框架，請將以下幾行加入[不使用框架的外掛程式 (教學)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 陳述式。

```cpp
case EP_GET_INFO:
	return wParam == EPGI_ALLOW_OPEN_SAME_GROUP || wParam == EPGI_ALLOW_MULTIPLE_INSTANCES;
```

## 支援版本

支援 EmEditor 5.00 或之後的版本。
