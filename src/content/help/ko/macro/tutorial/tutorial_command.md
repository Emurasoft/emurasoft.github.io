# EmEditor 명령 실행 (튜토리얼)

일부 명령에는 해당하는 메서드가 없습니다. 매크로는 이러한 명령을 ID로 실행할 수 있습니다.

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4278 );   // 줄 끝의 공백 제거
```

ID와 예시를 찾으려면 [명령 참조](../../cmd/index)에서 명령의 페이지를 열고 **매크로** 부분을 확인합니다.

명령을 선택하면서 [매크로를 기록](tutorial_record)한 다음 **매크로** 메뉴에서 [**편집**](../../cmd/macros/macro_edit)을 선택하여 해당 줄을 볼 수도 있습니다.

## 명령을 켜거나 끄려면

**줄 바꿈 없음**과 같은 명령은 켜짐 또는 꺼짐 상태입니다. 명령을 확실히 켜려면 먼저 상태를 확인합니다.

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );   // 줄 바꿈 없음
}
```

[`QueryStatusByID` 메서드](../editor/editor_querystatusbyid)는 명령이 켜져 있으면 `eeStatusLatched`를 반환하고, 명령을 지금 사용할 수 있으면 `eeStatusEnabled`를 반환합니다.

## 다른 매크로나 프로그램을 실행하려면

```javascript
editor.ExecuteMacro( "C:\\Macros\\Trim.jsee" );
shell.Run( "notepad.exe" );
```

[`ExecuteMacro` 메서드](../editor/editor_executemacro)와 [`Run` 메서드](../shell/run)를 참조하십시오.
