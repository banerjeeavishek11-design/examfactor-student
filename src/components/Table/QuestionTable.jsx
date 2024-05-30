import { Dimensions, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import MathJax from '../mathJax/MathJax';
import { moderateScale } from 'react-native-size-matters';

const mmlOptions = {
  styles: {
    '#formula': {
      color: 'white',
      'font-size': '12',
      'font-family': 'Poppins-SemiBold',
    },
  },
  jax: ['input/MathML'],
};
const mathjaxStyles = {
  mathjaxContainer: {
    backgroundColor: 'transparent',
  },
};

const QuestionTable = ({ content }) => {
  const { Layout, Fonts } = useTheme();
  useEffect(() => {
    // console.log('table content', content);
  }, [content]);
  const isTablet = Dimensions.get('window').width >= 600;

  const titleStyle = [
    Fonts.fontSizeExtraSmall,
    Fonts.fontWeightRegular,
    {
      color: Colors.white,
      opacity: 0.7,
    },
  ];
  const rowTextStyle = [
    Fonts.fontSizeSmall,
    Fonts.fontWeightSmall,
    {
      color: Colors.white,
    },
  ];

  const handleTableContent = (cellContent, isRow) => {
    const completeContent = cellContent.map((val) => val.data).join('');
    const mathMLRegex = /<math(?:[^>]*?)>([\s\S]*?)<\/math>/i;
    if (mathMLRegex.test(completeContent)) {
      return (
        <MathJax
          mathJaxOptions={mmlOptions}
          html={completeContent}
          style={[mathjaxStyles.mathjaxContainer]}
        />
      );
    } else {
      if (isRow) return <Text style={rowTextStyle}>{completeContent}</Text>;
      else return <Text style={titleStyle}>{completeContent}</Text>;
    }
  };

  return (
    <View style={{ marginBottom: 20 }}>
      {content && (
        <View
          style={[
            Layout.fullWidth,
            Layout.autoHeight,
            {
              borderRadius: 14,
              overflow: 'hidden',
            },
          ]}
        >
          {/* Table header */}
          <View
            style={{
              flexDirection: 'row',

              backgroundColor: Colors.CardBackgroundColor,
            }}
          >
            <View style={[styles.tableHeader]}>
              {handleTableContent(content.tbHeaders[0].contents, false)}
            </View>
            <View style={{ borderRightWidth: 1, borderColor: 'black' }} />
            <View style={[styles.tableHeader]}>
              {handleTableContent(content.tbHeaders[1].contents, false)}
            </View>
          </View>
          {/* Table Rows */}
          {content.tbRows.map((row, i) => {
            return (
              <View
                key={row.tableCells[0].cellContents[0].data}
                style={{
                  flexDirection: 'row',
                  paddingHorizontal: 10,
                  borderColor: Colors.textGray,
                  backgroundColor:
                    i % 2 === 0
                      ? Colors.leaderBoardCellBackgroundColor
                      : Colors.CardBackgroundColor,
                }}
              >
                <View style={[styles.tableRow]}>
                  {handleTableContent(row.tableCells[0].cellContents, true)}
                </View>
                <View style={{ borderRightWidth: 1, borderColor: 'black' }} />
                <View style={[styles.tableRow, { paddingLeft: 10 }]}>
                  {handleTableContent(row.tableCells[1].cellContents, true)}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default QuestionTable;

const styles = StyleSheet.create({
  tableHeader: {
    width: '50%',
    marginRight: 10,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  tableRow: {
    width: '50%',
    marginRight: 10,
    paddingVertical: 12,
  },
});
