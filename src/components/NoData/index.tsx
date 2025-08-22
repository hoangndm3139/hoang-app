import {View, Text} from 'react-native';
import IconNoData from '../../assets/icons/ic_nodata.svg';

function NoData() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}>
        <IconNoData width={375} height={200} />
        <Text
          style={{
            position: 'absolute',
            bottom: 10,
            fontSize: 30,
            color: '#B8C4CC',
            fontWeight: 500,
          }}>
          No Data
        </Text>
      </View>
    </View>
  );
}

export default NoData;
