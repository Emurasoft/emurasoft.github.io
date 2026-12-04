# 좁히기 설정/해제 명령

## 요약

선택된 부분 만을 편집 가능한 영역으로 설정하거나 초기화하고 나머지는 엑세스 할수 없도록 합니다.

## 설명

선택된 부분 만 (전체 논리 줄 포함)을 편집 가능한 영역으로 설정하거나 초기화하고 나머지는 엑세스 할수 없도록 합니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **좁히기**
- [모든 명령](../tools/all_commands): **편집** \> **좁히기** \> **좁히기 설정/해제**
- 도구 모음: ![좁히기 설정/해제](../../images/narrowing.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_NARROWING_TOGGLE (4456)
```

## 매크로

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4456);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4456
```
