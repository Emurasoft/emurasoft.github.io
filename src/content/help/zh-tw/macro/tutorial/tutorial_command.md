# 執行 EmEditor 的命令 (教學)

有些命令沒有專用的方法。巨集可以使用命令的 ID 來執行這些命令：

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4278 );   // 刪除行尾的空白
```

若要查詢 ID 和範例，請在[命令參考](../../cmd/index)中開啟該命令的頁面，然後查看 **巨集**。

您也可以在選擇命令的同時[錄製巨集](tutorial_record)，然後在 **巨集** 功能表中選擇 [**編輯**](../../cmd/macros/macro_edit) 來查看該行。

## 開啟或關閉命令

**不換行** 等命令有開啟和關閉兩種狀態。若要確保命令處於開啟狀態，請先查看其狀態：

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );   // 不換行
}
```

如果命令處於開啟狀態，[`QueryStatusByID` 方法](../editor/editor_querystatusbyid)會傳回 `eeStatusLatched`；如果命令目前可以使用，則傳回 `eeStatusEnabled`。

## 執行其他巨集或程式

```javascript
editor.ExecuteMacro( "C:\\Macros\\Trim.jsee" );
shell.Run( "notepad.exe" );
```

請參閱 [`ExecuteMacro` 方法](../editor/editor_executemacro)和 [`Run` 方法](../shell/run)。
