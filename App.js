// AllHobbies.js
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

import Hobbies from './Hobbies';

const AllHobbies = () => {
    // quiz answer (bound to Picker and chips)
    const [ans1, setAns1] = useState('Drawing');

    const checkAnswers = () => {
        let score = 0;
        if (ans1 === 'Drawing') score++;
        const message = score === 1 ? 'Good job!' : 'Continue to work harder!';
        Alert.alert('Result', `You got ${score} / 1 correct!\n${message}`);
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
            <StatusBar style="dark" />

            {/* Ribbon Header */}
            <View style={styles.headerRibbon}>
                <Text style={styles.headerBadge}>♡ welcome ♡</Text>
                <Text style={styles.title}>My Hobby Webpage</Text>
                <Text style={styles.subtitle}>soft blush • cute & cozy • by Jiayi</Text>
                <Text style={styles.sparkles}>✿  ❀  ✿</Text>
            </View>

            {/* Cute chips (also sets your quiz answer) */}
            <View style={styles.chipsRow}>
                {['Drawing', 'Programming', 'Designing', 'Dancing'].map((opt) => {
                    const active = ans1 === opt;
                    return (
                        <TouchableOpacity
                            key={opt}
                            onPress={() => setAns1(opt)}
                            activeOpacity={0.9}
                            style={[styles.chip, active && styles.chipActive]}
                        >
                            <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Cards */}
            <View style={styles.hobbiesCard}>
                <View style={styles.cardTag}><Text style={styles.cardTagText}>♡ fav</Text></View>
                <Hobbies
                    title="Drawing"
                    description="Since I was young, I enjoy drawing using colour pencils as a medium."
                    poster={require('./assets/drawing.png')}
                />
                <View style={styles.cardBubbles}>
                    <View style={styles.bubbleSmall} />
                    <View style={styles.bubbleBig} />
                </View>
            </View>

            <View style={styles.hobbiesCard}>
                <View style={styles.cardTag}><Text style={styles.cardTagText}>✿ new</Text></View>
                <Hobbies
                    title="Programming"
                    description="I didn’t enjoy programming at first, but in semester 2 my C210 lecturer guided me and I began to like it."
                    poster={require('./assets/programming.png')}
                />
                <View style={styles.cardBubbles}>
                    <View style={styles.bubbleSmall} />
                    <View style={styles.bubbleBig} />
                </View>
            </View>

            <View style={styles.hobbiesCard}>
                <View style={styles.cardTag}><Text style={styles.cardTagText}>★ shine</Text></View>
                <Hobbies
                    title="Designing"
                    description="I enjoy designing using Picsart, Adobe Illustrator, and Adobe Photoshop."
                    poster={require('./assets/designing.png')}
                />
                <View style={styles.cardBubbles}>
                    <View style={styles.bubbleSmall} />
                    <View style={styles.bubbleBig} />
                </View>
            </View>

            {/* Divider + Question */}
            <View style={styles.divider} />
            <Text style={styles.questionText}>So, what is your hobby?</Text>

            {/* Picker */}
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={ans1}
                    onValueChange={(value) => setAns1(value)}
                    style={styles.picker}
                    dropdownIconColor="#C03A71"
                >
                    <Picker.Item label="Drawing" value="Drawing" />
                    <Picker.Item label="Dancing" value="Dancing" />
                    <Picker.Item label="Programming" value="Programming" />
                    <Picker.Item label="Designing" value="Designing" />
                </Picker>
            </View>

            {/* Submit */}
            <View style={styles.buttonWrap}>
                <TouchableOpacity onPress={checkAnswers} style={styles.button} activeOpacity={0.88}>
                    <Text style={styles.buttonText}>Submit Answer</Text>
                </TouchableOpacity>
                <Text style={styles.footerNote}>psst… you can tap the chips above too 💗</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    /* Page */
    screen: { flex: 1, backgroundColor: '#FFEFF6' }, // very soft blush
    container: { padding: 24, alignItems: 'center' },

    /* Header Ribbon */
    headerRibbon: {
        width: '100%',
        backgroundColor: '#FFE3EE',   // blush block
        borderRadius: 26,
        paddingVertical: 20,
        paddingHorizontal: 18,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFD2E3',
        shadowColor: '#FF9AC2',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.22,
        shadowRadius: 10,
        elevation: 6,
        marginBottom: 12,
    },
    headerBadge: {
        backgroundColor: '#FFFFFF',
        color: '#BF3B76',
        fontSize: 12,
        paddingVertical: 4,
        paddingHorizontal: 14,
        borderRadius: 999,
        borderWidth: 1.5,
        borderColor: '#FFC8DB',
        overflow: 'hidden',
        marginBottom: 8,
    },
    title: {
        fontSize: 30,
        fontWeight: '900',
        color: '#FF66A6', // candy pink
        textAlign: 'center',
        letterSpacing: 1,
        textShadowColor: '#FFC4D6',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    subtitle: { marginTop: 6, fontSize: 13, color: '#AD5E8C' },
    sparkles: { marginTop: 8, fontSize: 18, color: '#FF9EC7' },

    /* Chips */
    chipsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        justifyContent: 'center',
        marginTop: 14,
        marginBottom: 6,
        width: '100%',
    },
    chip: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        backgroundColor: '#FFF',
        borderRadius: 999,
        borderWidth: 2,
        borderColor: '#FFD6E8',
    },
    chipActive: {
        backgroundColor: '#FF7BBF',
        borderColor: '#FF7BBF',
        shadowColor: '#FFB6C1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 6,
        elevation: 4,
    },
    chipText: {
        color: '#C03A71',
        fontSize: 13,
        fontWeight: '600',
    },
    chipTextActive: { color: '#FFF' },

    /* Cards */
    hobbiesCard: {
        width: '95%',
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        marginVertical: 16,
        padding: 20,
        borderWidth: 2,
        borderColor: '#FFD6E8',
        shadowColor: '#FF99CC',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 6,
        overflow: 'hidden',
    },

    /* Tiny ribbon tag on each card (top-left) */
    cardTag: {
        position: 'absolute',
        top: 10,
        left: 12,
        backgroundColor: '#FF7BBF',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFD6E8',
        zIndex: 2,
    },
    cardTagText: { color: '#FFF', fontWeight: '800', fontSize: 11, letterSpacing: 0.5 },

    /* Subtle decorative bubbles behind content */
    cardBubbles: { position: 'absolute', right: -10, bottom: -10, zIndex: 0 },
    bubbleSmall: {
        width: 46, height: 46, borderRadius: 23,
        backgroundColor: '#FFEAF2', opacity: 0.9,
        borderWidth: 1.5, borderColor: '#FFD6E8', marginBottom: 8,
    },
    bubbleBig: {
        width: 72, height: 72, borderRadius: 36,
        backgroundColor: '#FFF4F8', opacity: 0.9,
        borderWidth: 1.5, borderColor: '#FFD6E8',
    },

    /* Divider */
    divider: {
        width: '92%',
        marginTop: 6, marginBottom: 4,
        borderBottomWidth: 2,
        borderBottomColor: '#FFD6E8',
        borderStyle: 'dashed',
    },

    /* Question + Picker */
    questionText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#E73C7E',
        textAlign: 'center',
        marginTop: 16,
        marginBottom: 10,
    },
    pickerBox: {
        width: '92%',
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#FFB6C1',
        borderRadius: 18,
        marginBottom: 20,
        shadowColor: '#FFCCE0',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.35,
        shadowRadius: 5,
        elevation: 4,
    },
    picker: { color: '#C03A71' },

    /* Button */
    buttonWrap: { alignItems: 'center', marginVertical: 8, width: '100%', gap: 6 },
    button: {
        backgroundColor: '#FF7BBF',
        paddingVertical: 14,
        paddingHorizontal: 36,
        borderRadius: 40,
        shadowColor: '#FFB6C1',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 5,
        borderWidth: 2,
        borderColor: '#FFD6E8',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '900',
        letterSpacing: 0.8,
        textShadowColor: '#FF99CC',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    footerNote: { fontSize: 12, color: '#A85A86', textAlign: 'center' },
});

export default AllHobbies;
