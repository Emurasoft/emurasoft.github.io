# EP\_USE\_DROPPED\_FILES

플러그 인이 끌어 놓은 파일을 사용하려는지 여부를 조회합니다.

```
EP_USE_DROPPED_FILES
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndView`

EmEditor 보기의 창 핸들입니다.

## 반환 값

반환 값이 TRUE이면 EmEditor는 끌어 놓은 파일을 열지 않습니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `UseDroppedFiles` 함수가 호출됩니다. 예시는 [끌어다 놓은 파일 처리 (튜토리얼)](../tutorial/dropped_files)을 참조하십시오.

## 버전

버전 8.00 이상에서 지원됩니다.
