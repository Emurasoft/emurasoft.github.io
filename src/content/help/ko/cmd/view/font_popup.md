# 글꼴 명령

## 요약

글꼴을 선택하는 팝업 메뉴를 표시합니다.

## 설명

이 명령은
[**최근 글꼴** (여러 메뉴) 명령](mru_font1),
[**글꼴 크기 크게**](increase_font_size), [**글꼴 크기 작게**](decrease_font_size),
[**글꼴 크기 재설정**](reset_font_size), [**현재 글꼴 크기를 기본값으로**](set_default_font_size) 명령,
**글꼴 범주** 하위 메뉴, [**글꼴** 명령](font), [**DirectWrite 사용** 명령](use_directwrite)이 포함된 팝업 메뉴를 표시합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **글꼴** \> **글꼴** (팝업 메뉴)
- 도구 모음: ![글꼴 명령](../../images/fontpopup.webp) (화살표 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FONT_POPUP (4282)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4282);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4282
```
