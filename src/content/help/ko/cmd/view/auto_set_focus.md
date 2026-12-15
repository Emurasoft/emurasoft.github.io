# 자동으로 포커스 설정 (셀 도구 모음) 명령

## 요약

셀 도구 모음에 자동으로 포커스를 설정합니다.

## 설명

셀 도구 모음에 자동으로 포커스를 설정합니다. 이 명령은 EmEditor Professional에서만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **도구 모음** \> **셀 도구 모음 옵션** \> **자동으로 포커스 설정**
- 도구 모음: ![자동으로 포커스 설정](../../images/commonsettings.webp) (셀 도구 모음) + 자동으로 포커스 설정
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CELL_BAR_AUTO_FOCUS (3970)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3970);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3970
```
