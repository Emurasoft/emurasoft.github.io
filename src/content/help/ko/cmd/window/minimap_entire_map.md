# 전체 미니맵 표시 명령

## 요약

미니맵 전체를 표시합니다.

## 설명

미니맵에 문서 전체를 표시할지 여부를 전환합니다. 이 명령은 미니맵이 표시되어 있거나 **가리킬 때 미니맵 표시**가 켜져 있을 때만 사용할 수 있습니다. 이 명령은 Professional 에디션에서만, 그리고 구성 속성 대화 상자의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에서 **수직 스크롤 막대에 마커 표시** 체크 박스가 선택되어 있을 때만 사용할 수 있습니다. 이 설정은 현재 구성에 저장됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **스크롤** \> **전체 지도 표시**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MINIMAP_ENTIRE_MAP (3978)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3978);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3978
```
