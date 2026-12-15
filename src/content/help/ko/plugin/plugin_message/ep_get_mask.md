# EP\_GET\_MASK

도구 모음에 있는 플러그 인 단추의 마스크 색을 가져옵니다.

```
EP_GET_MASK
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 매개 변수

`hwndParent`

EmEditor 프레임 창의 창 핸들입니다.

`flags`

가져올 비트맵의 색 농도를 지정합니다. EmEditor는 현재 BITMAP\_24BIT\_COLOR만 보냅니다.

| 값 | 의미 |
| --- | --- |
| BITMAP\_24BIT\_COLOR | 24비트 색(트루 컬러) 비트맵 |
| BITMAP\_256\_COLOR | 256색 비트맵 |

## 반환 값

도구 모음에 있는 플러그 인 단추의 마스크 색을 RGB( r, g, b ) 값으로 반환해야 합니다. 비트맵의 마스크 색은 도구 모음의 배경색으로 바뀝니다. 큰 비트맵의 마스크 색은 작은 비트맵의 마스크 색과 같아야 합니다. 현재 16색 비트맵에는 마스크 색을 지정할 수 없습니다. 반환 값이 0이면 EmEditor는 RGB(192,192,192)를 기본 마스크 색으로 사용합니다.
