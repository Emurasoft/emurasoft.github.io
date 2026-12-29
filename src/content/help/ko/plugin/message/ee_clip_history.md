# EE\_CLIP\_HISTORY

클립보드 기록을 조작합니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetClip](../macro/editor_getclip), [Editor\_GetClipPos](../macro/editor_getclippos), [Editor\_InsertClip](../macro/editor_insertclip), [Editor\_RemoveClip](../macro/editor_removeclip), [Editor\_RotateClip](../macro/editor_rotateclip) 또는 [Editor\_SetClipPos](../macro/editor_setclippos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM) (CLIP_INFO*) pCI;
```

## 매개 변수

`pCI`

[CLIP\_INFO](../structure/clip_info) 구조체에 대한 포인터입니다.

## 반환 값

메시지가 실패하면 반환 값은 -1입니다. 메시지가 성공하면 반환 값은 CLIP\_INFO 구조체의 nAction 매개 변수에 지정한 값에 따라 다릅니다. nAction 매개 변수가 CI\_GET\_CLIP이면 반환 값은 종료 NULL을 포함하여 텍스트를 받는 데 필요한 pszBuf 버퍼의 크기(문자 단위)입니다. CI\_INSERT\_CLIP이면 반환 값은 새 텍스트가 삽입된 클립보드 기록에서의 위치입니다. CI\_REMOVE\_CLIP이면 반환 값은 텍스트가 제거된 클립보드 기록에서의 위치입니다. CI\_GET\_CLIP\_POS이면 반환 값은 클립보드 기록에서의 현재 위치입니다. CI\_SET\_CLIP\_POS이면 반환 값은 클립보드 기록에서의 새 위치입니다(위치는 마지막 항목까지로 제한됩니다). CI\_ROTATE\_CLIP이면 반환 값은 1입니다. iPos가 양수이면 첫 번째 항목이 끝으로 이동하고, 음수이면 마지막 항목이 맨 앞으로 이동합니다. CI\_MOVE\_CLIP이면 반환 값은 1입니다. CI\_GET\_CLIP\_TYPE이면 반환 값은 TRUE이고 nFlags 멤버가 선택 유형을 받습니다. CI\_CLIP\_AVAILABLE이면 지정한 위치의 텍스트를 사용할 수 있는 경우 반환 값은 TRUE, 사용할 수 없는 경우 FALSE이고, 위치가 존재하지 않으면 -1입니다. 반환 값을 TRUE와 비교하십시오.

버전 26.5.3 이하에서는 CI\_ROTATE\_CLIP을 사용하면 이동하는 항목의 텍스트가 손상됩니다. 대신 CI\_MOVE\_CLIP을 사용하십시오.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
