# 결과 표시 (튜토리얼)

매크로는 여러 가지 방법으로 결과를 표시할 수 있습니다.

| 표시할 내용 | 사용할 기능 |
| --- | --- |
| 클릭할 때까지 기다리는 짧은 메시지 | [`alert`](../window/window_alert) |
| 사용자의 작업을 방해하지 않는 짧은 메시지 | [`status`](../window/window_status) |
| 커서 근처의 설명 | [`ShowTip`](../window/show_tip) |
| 목록 또는 로그 | [`OutputBar`](../output_bar/index) |
| 편집하거나 저장할 텍스트 | [새 문서](../editor/editor_newfile) |

다음 매크로는 출력 모음에 긴 줄의 목록을 표시합니다.

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	n = document.GetLine( y ).length;
	if( n > 80 ) {
		OutputBar.writeln( document.FullName + "(" + y + "): " + n );
	}
}
status = "완료되었습니다.";
```

출력 모음에서 파일 이름과 줄 번호가 있는 줄을 두 번 클릭하면 해당 줄로 이동합니다.

다음 매크로는 결과를 클립보드에 복사합니다.

```javascript
clipboardData.setData( "text", document.FullName );
```
