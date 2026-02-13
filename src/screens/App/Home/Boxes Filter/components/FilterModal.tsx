import { View, Text, Modal, FlatList, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import DeviceInfo from 'react-native-device-info'
import TitleBackHeader from 'components/TitleBackHeader'
import { styles } from '../styles'
import { CheckBoxFilter, UnCheckBoxFilter } from 'assets/svgs'
import RangeSlider from '@jesster2k10/react-native-range-slider';
import { useAppDispatch, useAppSelector } from 'store/store'
import GeneralSlice, { selectFilterCategories, selectFilterRating } from 'store/general'
import { selectCategories } from 'store/app'

const FilterModal = ({
    visable,
    Attributes,
    setVisable,
    setInd,
    setIndex,
    ind,
    Index,
    values,
    setPriceRange
}: {
    visable?: boolean;
    Attributes?: any;
    setVisable?: any;
    setInd?: any;
    setIndex?: any;
    ind?: any;
    Index?: any;
    values?: any;
    setPriceRange?: any
}) => {
    const hasNotch = DeviceInfo.hasNotch()
    const Rating = [1, 2, 3, 4, 5]
    const dispatch = useAppDispatch()
    const Categories = useAppSelector(selectCategories)
    const FilterCategories = useAppSelector(selectFilterCategories)
    const FilterRating = useAppSelector(selectFilterRating)
    const onChange = (min: number, max: number) => {
        setPriceRange(`${min} - ${max}`)
    }
    const _ChangeValue = (value: any, index: any) => {
        const arr = [...values]
        const Ind = arr?.findIndex(obj => obj === value)
        Ind !== -1 ? arr.splice(Ind, 1) : arr?.push(value)
        dispatch(GeneralSlice.changeFilterValues(arr))
    }

    const _ChangeCategory = (value: any, index: any) => {
        const arr = [...FilterCategories]
        const Ind = arr?.findIndex(obj => obj === value)
        Ind !== -1 ? arr.splice(Ind, 1) : arr?.push(value)
        dispatch(GeneralSlice.changeFilterCategories(arr))
    }
    const _ChangeRating = (value: any) => {
        dispatch(GeneralSlice.changeFilterRating(value))
    }
    return (
        <Modal style={{}} visible={visable}>
            <View style={{ height: hasNotch ? 74 : 20 }} />
            <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 20, marginBottom: 15 }}>
                <TitleBackHeader Title={ind == 0 ? 'الفئة' : ind == 1 ? 'السعر' : ind == (Attributes?.length + 2) ? 'التقييم' : Attributes[Index]?.key} onPress={() => {
                    setVisable(false)
                    setInd(null)
                    setIndex(null)
                }} />
                {ind == 1 &&
                    <View style={{ marginTop: 30 }}>
                        <RangeSlider
                            type="range" // ios only
                            min={0}
                            max={500000}
                            selectedMinimum={0} // ios only
                            selectedMaximum={500000} // ios only
                            tintColor="#FF8411"
                            handleColor="#FF8411"
                            handlePressedColor="#FF8411"
                            tintColorBetweenHandles="#FF8411"
                            onChange={onChange}
                            leftHandleColor='#FF8411'
                            rightHandleColor='#FF8411'
                        />
                    </View>
                }
                {ind == 0 && <FlatList
                    data={Categories}
                    scrollEnabled={false}
                    ItemSeparatorComponent={() => <View style={styles.divider} />}
                    style={{ flexGrow: 0 }}
                    renderItem={({ item, index }) => <>
                        <TouchableOpacity onPress={() => { _ChangeCategory(item, index) }} activeOpacity={.8} style={styles.LineContainer}>
                            {
                                FilterCategories?.findIndex((obj: any) => obj === item) != -1 ?
                                    <CheckBoxFilter />
                                    :
                                    <UnCheckBoxFilter />
                            }
                            <Text style={styles.Title}>{item?.name}</Text>
                        </TouchableOpacity>
                    </>}
                />}
                <FlatList
                    data={Attributes[Index]?.value}
                    scrollEnabled={false}
                    ItemSeparatorComponent={() => <View style={styles.divider} />}
                    style={{ flexGrow: 0 }}
                    renderItem={({ item, index }) => <>
                        <TouchableOpacity onPress={() => _ChangeValue(item, index)} activeOpacity={.8} style={styles.LineContainer}>
                            {
                                values?.findIndex((obj: any) => obj === item) != -1 ?
                                    <CheckBoxFilter />
                                    :
                                    <UnCheckBoxFilter />
                            }
                            <Text style={styles.Title}>{item}</Text>
                        </TouchableOpacity>
                    </>}
                />
                {ind == (Attributes?.length + 2) &&
                    <FlatList
                        data={Rating}
                        scrollEnabled={false}
                        ItemSeparatorComponent={() => <View style={styles.divider} />}
                        style={{ flexGrow: 0 }}
                        renderItem={({ item, index }) => <>
                            <TouchableOpacity onPress={() => _ChangeRating(item)} activeOpacity={.8} style={styles.LineContainer}>
                                {
                                    FilterRating === item ?
                                        <CheckBoxFilter />
                                        :
                                        <UnCheckBoxFilter />
                                }
                                <Text style={styles.Title}>{item}</Text>
                            </TouchableOpacity>
                        </>}
                    />}
            </ScrollView>
        </Modal>
    )
}

export default FilterModal