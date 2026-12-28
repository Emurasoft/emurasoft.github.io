# 매크로 속도 향상 (튜토리얼)

문서를 변경할 때마다 EmEditor는 창을 다시 그리고 **실행 취소**를 위해 변경 내용을 기억하므로 시간이 걸립니다. 문서를 몇 번만 변경하는 매크로는 빠릅니다.

다음은 한 컴퓨터에서 20,000개 줄의 앞에 각각 "- "를 넣는 데 걸린 시간입니다.

| 방법 | 시간 |
| --- | --- |
| 각 줄로 이동하여 텍스트 삽입 | 9.9초 |
| 같은 방법에 `Redraw = false` 사용 | 2.0초 |
| `GetLine`으로 각 줄을 읽고 전체 텍스트를 한 번에 쓰기 | 0.09초 |
| `document.Text`로 전체 텍스트를 읽고 한 번에 쓰기 | 0.02초 |
| 정규식으로 바꾸기 | 0.006초 |

## 문서를 한 번만 변경하려면

1. [`Replace`](../selection/selection_replace), [`Sort`](../document/sort), [`DeleteDuplicates`](../document/delete_duplicates), [`BatchReplace`](../selection/batch_replace)와 같이 모든 작업을 한 번에 하는 메서드가 있는지 찾아봅니다.
2. 그런 메서드가 없으면 변수에 새 텍스트를 만들고 한 번에 씁니다. [각 줄 처리 (튜토리얼)](tutorial_lines)을 참조하십시오.
3. CSV 문서에서는 `GetCell`과 `SetCell` 대신 [`GetColumn`](../document/getcolumn)과 [`SetColumn`](../document/setcolumn)을 사용합니다.

## 여러 번 변경해야 하면

```javascript
Redraw = false;
CombineHistory = true;
for( y = document.GetLines(); y >= 1; y-- ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "* ";
	}
}
CombineHistory = false;
Redraw = true;
```

- [`Redraw`](../window/window_redraw)를 false로 설정하면 창을 다시 그리지 않습니다. 마지막에 true로 설정하십시오.
- [`CombineHistory`](../window/combine_history)는 모든 변경 내용을 하나로 묶으므로 **실행 취소** 한 번으로 모두 되돌릴 수 있습니다.
- [`DiscardUndo`](../window/discard_undo)를 사용하면 매우 큰 문서에서 메모리가 절약되지만 변경 내용을 실행 취소할 수 없습니다.

이 루프는 마지막 줄부터 시작합니다. 그러면 매크로가 줄을 삽입하거나 삭제해도 그 위에 있는 줄의 번호는 바뀌지 않습니다.
