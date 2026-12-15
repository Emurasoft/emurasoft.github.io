# Editor\_GetClip

클립보드 기록의 지정한 위치에 있는 텍스트를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszBuf`

텍스트를 받을 버퍼를 지정합니다.

`cchBuf`

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`iPos`

클립보드 기록에서의 위치를 지정합니다. (UINT)-1을 지정하면 클립보드 기록이 아니라 실제 클립보드 내용을 가져옵니다.

`nFlags`

이 값에는 실제 클립보드 형식이 채워집니다.

|     |     |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 형식이 일반 텍스트입니다. |
| SEL\_TYPE\_LINE | 클립보드 형식이 텍스트 줄입니다. |
| SEL\_TYPE\_BOX | 클립보드 형식이 텍스트의 세로 선택 영역입니다. |

## 반환 값

반환 값은 종료 NULL을 포함하여 텍스트를 받는 데 필요한 pszBuf 버퍼의 크기(문자 단위)입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
