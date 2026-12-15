# EE\_CLIP\_HISTORY

클립보드 기록을 조작합니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetClip](../macro/editor_getclip), [Editor\_GetClipPos](../macro/editor_getclippos), [Editor\_InsertClip](../macro/editor_insertclip), [Editor\_RemoveClip](../macro/editor_removeclip), [Editor\_RotateClip](../macro/editor_rotateclip) 또는 [Editor\_SetClipPos](../macro/editor_setclippos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM) (CLIP_INFO) pCI;
```

## 매개 변수

`pTI`

[CLIP\_INFO](../structure/clip_info) 구조체에 대한 포인터입니다.

## 반환 값

메시지가 실패하면 반환 값은 -1입니다. 메시지가 성공하면 반환 값은 CLIP\_INFO 구조체의 nAction 매개 변수에 지정한 값에 따라 다릅니다. nAction 매개 변수가 CI\_GET\_CLIP이면 반환 값은 종료 NULL을 포함하여 텍스트를 받는 데 필요한 pszBuf 버퍼의 크기(문자 단위)입니다. CI\_INSERT\_CLIP이면 반환 값은 새 텍스트가 삽입된 클립보드 기록에서의 위치입니다. CI\_REMOVE\_CLIP이면 반환 값은 텍스트가 제거된 클립보드 기록에서의 위치입니다. CI\_GET\_CLIP\_POS이면 반환 값은 클립보드 기록에서의 현재 위치입니다. CI\_SET\_CLIP\_POS이면 반환 값은 클립보드 기록에서의 이전 위치입니다. CI\_ROTATE\_CLIP이면 반환 값은 1입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
